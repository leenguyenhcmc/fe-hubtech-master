import { ConfigProvider } from 'antd';
import AOS from 'aos';
import Head from 'next/head';
import { Router, useRouter } from 'next/router';
import * as React from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';

import { store, useAppDispatch, useAppSelector } from '@src/app';
import Footer from '@src/components/App/Footer';
import Header from '@src/components/App/Header';
import ContactFormModal from '@src/components/Modals/ContactFormModal';
import TrialFormModal from '@src/components/Modals/TrialFormModal';
import ViewVideoModal from '@src/components/Modals/ViewVideoModal';
import WarningDisabledCookie from '@src/components/WarningDisabledCookie';
import { followDomainParameters } from '@src/containers/Auth/commons';
import {
  cancelContactModal,
  cancelTrialModal,
  cancelVideoModal,
  findOneEntity,
  initialDevice,
  selectAppDevice,
  selectAuth,
  selectContact,
  selectTrial,
  selectVideo,
} from '@src/slice';
// eslint-disable-next-line import/order
import { GlobalStyle, theme } from '@src/styled';

import 'antd/dist/antd.less';

import { DEVICES } from '@src/utils';

import { Content, ContentWrapper } from './styles';

const Container = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const appDevice = useAppSelector(selectAppDevice);
  const contact = useAppSelector(selectContact);
  const video = useAppSelector(selectVideo);
  const trial = useAppSelector(selectTrial);
  const auth = useAppSelector(selectAuth);

  React.useEffect(() => {
    if (auth?.isAuthenticated) {
      dispatch(findOneEntity({ id: auth?.item?.id, options: followDomainParameters }));
    } else {
      // delete cookie with key name = 'g_state'
      document.cookie = `g_state=; Max-Age=0; path=/; domain=${window.location.hostname}`;
    }
  }, [auth.isAuthenticated]);

  React.useEffect(() => {
    if (appDevice.isFirstLoad) {
      if (window.innerWidth < 768) {
        dispatch(initialDevice(DEVICES.MOBILE));
      } else {
        if (window.innerWidth <= 1024) {
          dispatch(initialDevice(DEVICES.TABLET));
        } else {
          dispatch(initialDevice(DEVICES.DESKTOP));
        }
      }
    }
  }, []);

  return (
    <>
      <ContentWrapper hiddenBackground>{children}</ContentWrapper>

      <ContactFormModal
        visible={contact.visible}
        onCancel={() => {
          dispatch(cancelContactModal());
        }}
      />
      <ViewVideoModal
        url={video.data}
        visible={video.visible}
        onCancel={() => {
          dispatch(cancelVideoModal());
        }}
      />
      <TrialFormModal
        visible={trial.visible}
        onCancel={() => {
          dispatch(cancelTrialModal());
        }}
      />
    </>
  );
};

const MyApp = ({ Component, pageProps }: { Component: any; pageProps: any }): JSX.Element => {
  const router = useRouter();

  const showHeader = !['/404', '/404/domain', '/sign-in', '/sign-up', '/forgot-password', '/reset-password'].includes(
    router.pathname
  );

  const handleCustomTheme = () => {
    const customTheme = {
      ...theme,
    };

    customTheme.colors.primary.main = '#39B54A';
    customTheme.colors.text.main = '#39B54A';

    return customTheme;
  };

  const handleScroll = () => {
    const currentScrollPos = window.pageYOffset;
    const ele = document.getElementById('header');
    if (document && ele) {
      if (currentScrollPos < 10) {
        ele.style.boxShadow = 'none';
      } else {
        ele.style.boxShadow = '0px 6px 16px rgba(0,0,0,0.1)';
      }
    }
  };

  React.useEffect(() => {
    AOS.init();
  }, []);

  React.useEffect(() => {
    if (window && document) {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  React.useEffect(() => {
    Router.events.on('routeChangeComplete', () => {
      window.scroll({
        top: 0,
        left: 0,
      });
    });
  }, []);

  return (
    <Provider store={store}>
      <ThemeProvider theme={handleCustomTheme()}>
        <ConfigProvider>
          <Head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0" />
          </Head>
          <GlobalStyle />
          {showHeader && <Header />}
          <WarningDisabledCookie isShowHeader={showHeader} />
          <Container>
            <Content>
              <Component {...pageProps} />
            </Content>
          </Container>
          {showHeader && <Footer />}
        </ConfigProvider>
      </ThemeProvider>
    </Provider>
  );
};

export default MyApp;
