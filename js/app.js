const {
  HashRouter,
  Switch,
  Route,
  NavLink,
  Redirect,
  useParams
} = ReactRouterDOM;

const { useState } = React;

const productos = [
  { id: 1, nombre: 'Auriculares Bluetooth', precio: 45999, stock: 12, codigo: 'AU-001' },
  { id: 2, nombre: 'Teclado Mecánico', precio: 68999, stock: 8, codigo: 'TE-002' },
  { id: 3, nombre: 'Mouse Gamer', precio: 32999, stock: 15, codigo: 'MO-003' },
  { id: 4, nombre: 'Monitor 24 pulgadas', precio: 219999, stock: 5, codigo: 'MN-004' },
  { id: 5, nombre: 'Webcam HD', precio: 54999, stock: 10, codigo: 'WB-005' },
  { id: 6, nombre: 'Parlante Portátil', precio: 79999, stock: 7, codigo: 'PA-006' }
];

function Layout({ children }) {
  return (
    <>
      <header className="header">
        <div className="container">
          <h1 className="brand">Tienda Virtual</h1>
          <nav className="nav">
            <NavLink exact to="/">Home</NavLink>
            <NavLink to="/registro">Registro</NavLink>
            <NavLink to="/login">Login</NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">{children}</div>
      </main>

      <footer className="footer">
        <div className="container">Tienda Virtual</div>
      </footer>
    </>
  );
}

function HomePage() {
  return (
    <Layout>
      <h2 className="page-title">Listado de productos</h2>
      <div className="grid">
        {productos.map((producto) => (
          <div className="card" key={producto.id}>
            <h2>{producto.nombre}</h2>
            <p className="price">Precio: ${producto.precio.toLocaleString('es-AR')}</p>
            <p className="stock">Stock: {producto.stock}</p>
            <NavLink className="button" to={`/producto/${producto.id}`}>
              Ver detalle
            </NavLink>
          </div>
        ))}
      </div>
    </Layout>
  );
}

function DetallePage() {
  const { id } = useParams();
  const producto = productos.find((item) => item.id === Number(id));

  if (!producto) {
    return (
      <Layout>
        <div className="not-found">
          <h2>Producto no encontrado</h2>
          <NavLink className="button" to="/">Volver al inicio</NavLink>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="detail-card">
        <h2>{producto.nombre}</h2>
        <p className="price">Precio: ${producto.precio.toLocaleString('es-AR')}</p>
        <p className="stock">Stock: {producto.stock}</p>
        <p className="code">Código: {producto.codigo}</p>
        <NavLink className="button" to="/">Volver</NavLink>
      </div>
    </Layout>
  );
}

function RegistroPage() {
  const [formulario, setFormulario] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  });
  const [mensaje, setMensaje] = useState('');

  const handleChange = (event) => {
    setFormulario({
      ...formulario,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMensaje('Formulario de registro enviado (solo maquetado).');
  };

  return (
    <Layout>
      <div className="form-card">
        <h2>Registro</h2>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" type="text" value={formulario.nombre} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="apellido">Apellido</label>
            <input id="apellido" name="apellido" type="text" value={formulario.apellido} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={formulario.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input id="password" name="password" type="password" value={formulario.password} onChange={handleChange} required />
          </div>

          <button type="submit">Registrarse</button>
        </form>
        {mensaje && <p className="message">{mensaje}</p>}
      </div>
    </Layout>
  );
}

function LoginPage() {
  const [formulario, setFormulario] = useState({
    email: '',
    password: ''
  });
  const [mensaje, setMensaje] = useState('');

  const handleChange = (event) => {
    setFormulario({
      ...formulario,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMensaje('Formulario de login enviado (solo maquetado).');
  };

  return (
    <Layout>
      <div className="form-card">
        <h2>Login</h2>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input id="login-email" name="email" type="email" value={formulario.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Contraseña</label>
            <input id="login-password" name="password" type="password" value={formulario.password} onChange={handleChange} required />
          </div>

          <button type="submit">Ingresar</button>
        </form>
        {mensaje && <p className="message">{mensaje}</p>}
      </div>
    </Layout>
  );
}

function NotFoundPage() {
  return (
    <Layout>
      <div className="not-found">
        <h2>Página no encontrada</h2>
        <NavLink className="button" to="/">Ir al inicio</NavLink>
      </div>
    </Layout>
  );
}

function App() {
  return (
    <HashRouter>
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route path="/producto/:id" component={DetallePage} />
        <Route path="/registro" component={RegistroPage} />
        <Route path="/login" component={LoginPage} />
        <Route exact path="/home">
          <Redirect to="/" />
        </Route>
        <Route component={NotFoundPage} />
      </Switch>
    </HashRouter>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
