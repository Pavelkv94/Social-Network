import React from 'react';
import { HashRouter, Route, withRouter, Switch, NavLink, BrowserRouter } from 'react-router-dom';
import './App.css';
import 'antd/dist/antd.css';
import { Music } from './components/Music/Music';
import { News } from './components/News/News';
import { SettingContainer } from './components/Setting/SettingContainer';
import HeaderContainer from './components/Header/HeaderContainer';
import { Login } from './components/Login/Login';
import { connect, Provider } from 'react-redux';
import { initializeApp } from './redux/appReducer'
import { compose } from 'redux';
import { store, ReduxStateType } from './redux/redux-store';
import { Preloader } from './components/common/Preloader/Preloader';
import { Layout, Menu } from 'antd';
import { Navbar } from './components/Navbar/Navbar';
import { Notify } from './components/common/Notify/Notify';

const { Sider, Content } = Layout;


const Dialogs = React.lazy(() => import('./components/Dialogs/Dialogs'));
const UsersPage = React.lazy(() => import('./components/Users/UsersContainer'));
const ProfileContainer = React.lazy(() => import('./components/Profile/ProfileContainer'));


type AppPropsType = {
  initialized: boolean
  isAuth: boolean
  initializeApp: () => void
}

class App extends React.Component<AppPropsType> {

  state = {
    collapsed: false,
  };

  toggle = () => {
    this.setState({
      collapsed: !this.state.collapsed,
    });
  };

  catchError = (reason: any, promise: any) => {
    alert("Error")
    console.log(reason)
  }

  componentDidMount() {
    this.props.initializeApp();

    //@ts-ignore
    window.addEventListener('unhandlerejection', this.catchError)
  }

  componentWillUnmount() {
    //@ts-ignore
    window.removeEventListener('unhandlerejection', this.catchError)
  }

  render() {
    if (!this.props.initialized) {
      return <Preloader />
    }

    return (

      <Layout>
        <Notify />
        {
          this.props.isAuth &&
          <Sider trigger={null} collapsible collapsed={this.state.collapsed} >

            <Navbar />

          </Sider>
        }


        <Layout className="site-layout">
          <HeaderContainer collapsed={this.state.collapsed} callback={this.toggle} />
          {/* <Header className="site-layout-background" style={{ padding: 0, color: "red" }}>
            {React.createElement(this.state.collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
              className: 'trigger',
              onClick: this.toggle,
            })}


          </Header> */}
          <Content
            className="site-layout-background"
            style={{
              padding: 24,
              minHeight: '95vh',
            }}

          >
            <Switch>
              <Route exact path="/" render={() => { return <React.Suspense fallback={<Preloader />}> <ProfileContainer /></React.Suspense> }
              } />
              <Route render={() => { return <React.Suspense fallback={<Preloader />}><Dialogs /></React.Suspense> }
              } path="/dialogs" />
              <Route render={() => { return <React.Suspense fallback={<Preloader />}> <ProfileContainer /></React.Suspense> }
              } path="/profile/:userId?" />
              <Route render={() => <News />} path="/news" />
              <Route render={() => <Music />} path="/music" />
              <Route render={() => { return <React.Suspense fallback={<Preloader />}> <UsersPage /></React.Suspense> }
              } path="/users" />
              <Route render={() => <SettingContainer />} path="/setting" />
              <Route render={() => <Login />} path="/login" />
              <Route render={() => <div className="errorBack"></div>} path="*" />
            </Switch>
          </Content>
        </Layout>
      </Layout>
      // <div className='app-wrapper' >
      //   <HeaderContainer />
      //   <Navbar />
      //   <div className="app-wrapper-content">
      //     <Switch>
      //       <Route exact path="/" render={() => { return <React.Suspense fallback={<Preloader />}> <ProfileContainer /></React.Suspense> }
      //       } />
      //       <Route render={() => { return <React.Suspense fallback={<Preloader />}><DialogsContainer /></React.Suspense> }
      //       } path="/dialogs" />
      //       <Route render={() => { return <React.Suspense fallback={<Preloader />}> <ProfileContainer /></React.Suspense> }
      //       } path="/profile/:userId?" />
      //       <Route render={() => <News />} path="/news" />
      //       <Route render={() => <Music />} path="/music" />
      //       <Route render={() => { return <React.Suspense fallback={<Preloader />}> <UsersPage /></React.Suspense> }
      //       } path="/users" />
      //       <Route render={() => <SettingContainer />} path="/setting" />
      //       <Route render={() => <Login />} path="/login" />
      //       <Route render={() => <div className="errorBack"></div>} path="*" />
      //     </Switch>
      //   </div>
      // </div>
    );
  }
}
const mapStateToProps = (state: ReduxStateType) => ({
  initialized: state.app.initialized,
  isAuth: state.auth.isAuth
})

let AppContainer = compose<React.ComponentType>(
  withRouter,
  connect(mapStateToProps, { initializeApp }))(App)
//HashRouter  идет отсчет от корня
const SamuraiJSApp: React.FC = () => {
  return <BrowserRouter
  //BrowserRouter   basename={process.env.PUBLIC_URL}
  >
    <Provider store={store}>
      <AppContainer />
    </Provider>
  </BrowserRouter>
}
export default SamuraiJSApp;