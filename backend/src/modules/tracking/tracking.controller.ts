import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { AuthUser } from 'src/common/interfaces/auth-user.interface';
import { HistoryQueryDto } from './dto/history-query.dto';
import { ReceiveLocationDto } from './dto/receive-location.dto';
import { TrackingService } from './tracking.service';

@Controller('tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Post('location')
  receiveLocation(@Body() dto: ReceiveLocationDto) {
    return this.trackingService.receiveLocation(dto);
  }

  @Get('vehicles')
  @UseGuards(JwtAuthGuard)
  getVehicles(@CurrentUser() authUser: AuthUser) {
    return this.trackingService.getVehicles(authUser);
  }

  @Get('vehicles/:id/history')
  @UseGuards(JwtAuthGuard)
  getVehicleHistory(
    @CurrentUser() authUser: AuthUser,
    @Param('id', ParseIntPipe) id: number,
    @Query() query: HistoryQueryDto,
  ) {
    return this.trackingService.getVehicleHistory(authUser, id, query);
  }

  @Get('vehicles/:id/last-location')
  @UseGuards(JwtAuthGuard)
  getVehicleLastLocation(
    @CurrentUser() authUser: AuthUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.trackingService.getVehicleLastLocation(authUser, id);
  }
}
