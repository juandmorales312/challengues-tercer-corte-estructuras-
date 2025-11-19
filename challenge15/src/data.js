import { NaryNode } from "./components/NaryNode";
import { NaryTree } from "./components/NaryTree";

const root = new NaryNode("Inicio", "/", "Home");

const products = new NaryNode("Productos", "/products", "Products");
products.addChild(new NaryNode("Teléfonos", "/products/phones", "Products"));
products.addChild(new NaryNode("Portátiles", "/products/laptops", "Products"));
products.addChild(new NaryNode("Accesorios", "/products/accessories", "Products"));

const contact = new NaryNode("Contacto", "/contact", "Contact");

const menuTree = new NaryTree(root);
root.addChild(products);
root.addChild(contact);

menuTree.traverseDFS();
export default menuTree;