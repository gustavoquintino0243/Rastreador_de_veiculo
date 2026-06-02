import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';
import { UserRole } from 'src/common/enums/user-role.enum';

interface SocketPayload {
  sub: number;
  role: UserRole;
  email: string;
  type: 'access' | 'refresh';
}

@WebSocketGateway({
  namespace: '/tracking',
  cors: {
    origin: '*',
  },
})
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  handleConnection(client: Socket): void {
    const token = this.extractToken(client);

    if (!token) {
      client.disconnect();
      return;
    }

    try {
      const payload = this.jwtService.verify<SocketPayload>(token, {
        secret: this.configService.get<string>('JWT_SECRET', 'super_secret_key'),
      });

      if (payload.type !== 'access') {
        client.disconnect();
        return;
      }

      client.data.user = payload;

      if (payload.role === UserRole.ADMIN) {
        client.join('admins');
      } else {
        client.join(`user:${payload.sub}`);
      }
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(_: Socket): void {}

  broadcastVehicleLocation(ownerId: number, payload: unknown): void {
    this.server.to('admins').emit('vehicle:location:update', payload);
    this.server.to(`user:${ownerId}`).emit('vehicle:location:update', payload);
  }

  private extractToken(client: Socket): string | null {
    const authToken = client.handshake.auth?.token;
    if (typeof authToken === 'string' && authToken.length > 0) {
      return authToken;
    }

    const authorization = client.handshake.headers.authorization;
    if (typeof authorization === 'string' && authorization.startsWith('Bearer ')) {
      return authorization.slice(7);
    }

    return null;
  }
}
