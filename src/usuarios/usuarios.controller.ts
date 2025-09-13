import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUsuarioDto } from './usuarios.dto';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
    constructor (private usuarioService: UsuariosService){}
    @Get('/')
    findAll () {
        return this. usuarioService.findAll()
    }
    @Post()
    create(@Body() createUsuarioDto: CreateUsuarioDto) {
        return this.usuarioService.createUsuario(createUsuarioDto);
    }
}
