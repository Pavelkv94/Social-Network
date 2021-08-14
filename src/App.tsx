import React from 'react';
import { HashRouter, Route, withRouter, Switch, NavLink } from 'react-router-dom';
import './App.css';
import 'antd/dist/antd.css';
import { Navbar } from './components/Navbar/Navbar';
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
import { UsersPage } from './components/Users/UsersContainer';
import { Avatar } from 'antd';

import { Layout, Menu } from 'antd';
import {
  UserOutlined,
  MessageOutlined,
  UsergroupDeleteOutlined,
  NotificationOutlined,
  HeartOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;


const DialogsContainer = React.lazy(() => import('./components/Dialogs/DialogsContainer'));
//const UsersContainer = React.lazy(() => import('./components/Users/UsersContainer'));
const ProfileContainer = React.lazy(() => import('./components/Profile/ProfileContainer'));


type AppPropsType = {
  initialized: boolean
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
        <Sider trigger={null} collapsible collapsed={this.state.collapsed} >

          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<UserOutlined />}>
              <NavLink to="/profile" > Profile</NavLink>
            </Menu.Item>
            <Menu.Item key="2" icon={<MessageOutlined />}>
              <NavLink to="/dialogs" >Messages</NavLink>
            </Menu.Item>
            <Menu.Item key="3" icon={<UsergroupDeleteOutlined />}>
              <NavLink to="/users" >People</NavLink>
            </Menu.Item>
            <Menu.Item key="4" icon={<NotificationOutlined />}>
              <NavLink to="/news" >News</NavLink>
            </Menu.Item>
            <Menu.Item key="5" icon={<HeartOutlined />}>
              <NavLink to="/music" >Music</NavLink>
            </Menu.Item>

          </Menu>
        </Sider>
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
              minHeight: 280,
               //backgroundColor: "#a4d3ff"
            }}

          >
            <Switch>
              <Route exact path="/" render={() => { return <React.Suspense fallback={<Preloader />}> <ProfileContainer /></React.Suspense> }
              } />
              <Route render={() => { return <React.Suspense fallback={<Preloader />}><DialogsContainer /></React.Suspense> }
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
  initialized: state.app.initialized
})

let AppContainer = compose<React.ComponentType>(
  withRouter,
  connect(mapStateToProps, { initializeApp }))(App)
//HashRouter  идет отсчет от корня
const SamuraiJSApp: React.FC = () => {
  return <HashRouter
  //BrowserRouter   basename={process.env.PUBLIC_URL}
  >
    <Provider store={store}>
      <AppContainer />
    </Provider>
  </HashRouter>
}
export default SamuraiJSApp;