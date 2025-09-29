import {
  Injectable,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class ThrottlerUserGuard extends ThrottlerGuard {
  protected getTracker(req: any): Promise<string> {
    return req.user?.id ?? req.ip;
  }
}
