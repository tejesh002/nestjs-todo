import {
    ArgumentsHost,
    BadRequestException,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
  } from '@nestjs/common';
  import { isArray } from 'class-validator';
  import { Response } from 'express';
  
  @Catch()
  export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
      const context = host.switchToHttp();
      const response = context.getResponse<Response>();
  
      const status =
        exception instanceof HttpException || exception instanceof BadRequestException ? (exception as HttpException).getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
  
      if (status === 401) {
        response.status(status).json({
          success: false,
          error: ['Unauthorized'],
        });
      }
  
      if (status === 422) {
        const error = (exception as BadRequestException)['response']['message'] || (exception as BadRequestException)['response'];
  
        response.status(status).json({
          success: false,
          error: isArray(error) ? error : [error],
        });
      }
  
      if (status === 500) {
        response.status(status).json({
          success: false,
          error: ['Internal Server Error'],
        });
      }
  
      if (status === 400) {
        const error = (exception as BadRequestException)['response']['message'] || (exception as BadRequestException)['response'];
  
        response.status(status).json({
          success: false,
          error: isArray(error) ? error : [error],
        });
      }
  
      if (status === 403) {
        const error = (exception as HttpException)['response']['message'] || (exception as HttpException)['response'];
  
        response.status(status).json({
          success: false,
          error: isArray(error) ? error : [error],
        });
      }
  
      if (status === 404) {
        const error = (exception as HttpException)['response']['message'] || (exception as HttpException)['response'];
  
        response.status(status).json({
          success: false,
          error: isArray(error) ? error : [error],
        });
      }
    }
  }
  