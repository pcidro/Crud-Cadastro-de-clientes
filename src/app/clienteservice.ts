import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class Clienteservice {
  static repoClientes = '_clientes';

  salvar(cliente: Cliente) {
    const storage = this.obterStorage();
    storage.push(cliente);
    localStorage.setItem(Clienteservice.repoClientes, JSON.stringify(storage));
  }

  obterStorage(): Cliente[] {
    const repositorioClientes = localStorage.getItem(Clienteservice.repoClientes);
    if (repositorioClientes) {
      const clientes: Cliente[] = JSON.parse(repositorioClientes);
      return clientes;
    }
    const clientes: Cliente[] = [];
    localStorage.setItem(Clienteservice.repoClientes, JSON.stringify(clientes));
    return clientes;
  }
}
