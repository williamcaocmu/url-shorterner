import { Injectable } from '@nestjs/common';
import { nanoid } from 'nanoid';

@Injectable()
export class UidService {
  generate(length: number = 10) {
    return nanoid(length);
  }
}
