import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necesario para usar [(ngModel)] en el template

// Define la forma (shape) de un producto. TypeScript usará esto para
// validar que todos los objetos en el array tengan exactamente estos campos.
interface Producto {
  id: number;
  name: string;
  description: string;
  img: string;           // URL de la imagen del producto
  price: number;         // Precio original sin descuento
  priceConDescuento: number; // Precio actualizado después de aplicar el descuento
}

// Componente standalone: no necesita declararse en un NgModule.
// El selector 'app-form' es como se usa en otros templates: <app-form />
@Component({
  selector: 'app-form',
  imports: [FormsModule], // FormsModule habilita [(ngModel)] para el two-way binding
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  // Almacena el porcentaje de descuento ingresado por el usuario.
  // Está ligado al <input> del template con [(ngModel)], por eso
  // cualquier cambio en el input actualiza esta variable automáticamente.
  descuento: number = 0

  // Lista de productos que se muestran en pantalla.
  // Cada producto empieza con priceConDescuento igual a price (sin descuento aplicado).
  productos: Producto[] = [
    {
      id: 1,
      name: 'Auriculares Inalámbricos',
      description: 'Sonido espacial y cancelación de ruido para el trabajo y el ocio.',
      img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80',
      price: 149.99,
      priceConDescuento: 149.99
    },
    {
      id: 2,
      name: 'Smartwatch Avanzado',
      description: 'Monitor de salud y notificaciones inteligentes en tu muñeca.',
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80',
      price: 229.99,
      priceConDescuento: 229.99
    },
    {
      id: 3,
      name: 'Tablet Pro',
      description: 'Pantalla táctil de alta definición y batería de larga duración.',
      img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=300&q=80',
      price: 499.99,
      priceConDescuento: 499.99
    },
    {
      id: 4,
      name: 'Laptop Gamer',
      description: 'Rendimiento extremo para juegos y edición de video.',
      img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80',
      price: 1299.99,
      priceConDescuento: 1299.99
    },
    {
      id: 5,
      name: 'Cámara de acción',
      description: 'Resistente al agua y lista para grabar aventuras en 4K.',
      img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=300&q=80',
      price: 199.99,
      priceConDescuento: 199.99
    },
    {
      id: 6,
      name: 'Altavoz Inteligente',
      description: 'Control por voz y sonido envolvente para tu hogar conectado.',
      img: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=300&q=80',
      price: 99.99,
      priceConDescuento: 99.99
    },
    {
      id: 7,
      name: 'Teclado Mecánico RGB',
      description: 'Interruptores táctiles y retroiluminación personalizable.',
      img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80',
      price: 119.99,
      priceConDescuento: 119.99
    },
    {
      id: 8,
      name: 'Drone Compacto',
      description: 'Vuelo estable y cámara para capturar video aéreo.',
      img: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=300&q=80',
      price: 349.99,
      priceConDescuento: 349.99
    },
  ]

  // Se ejecuta cuando el usuario presiona "Aplicar Descuento".
  // Recorre todos los productos y calcula el nuevo precio con el descuento aplicado.
  aplicarDescuento() {
    this.productos = this.productos.map(producto => {
      // Calcula cuánto dinero se descuenta: precio * (porcentaje / 100)
      let descuento = producto.price * (this.descuento / 100)
      // Resta el descuento al precio original
      producto.priceConDescuento = producto.price - descuento
      return producto
    })
  }

}
