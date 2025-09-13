import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../usuarios/usuario.entity';
import { ROLES_KEY } from './roles.decorators';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
        context.getHandler(),
        context.getClass(),
        ]);

        if (!requiredRoles) {
        return true;
        }

        const { user } = context.switchToHttp().getRequest();
        
        if (!user) {
        throw new ForbiddenException('Usuario no autenticado');
        }

        const hasRole = requiredRoles.some((role) => user.rol === role);
        
        if (!hasRole) {
        throw new ForbiddenException('No tienes permisos para realizar esta acción');
        }

        return true;
    }
}