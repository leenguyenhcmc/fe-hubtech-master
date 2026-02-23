/* eslint-disable jsx-a11y/anchor-is-valid */
import { Menu } from 'antd';
import { DropdownPlacement, Row } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';

import { headerTranslate, languageNavbar } from '@src/locales';
import { theme } from '@src/styled';

import { CDropdown } from './styles';

const LanguageDropdown = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  const menuLanguage = (
    props: {
      title: string;
      url: string;
      icon?: any;
    }[]
  ) =>
    props.map((sub, index) => (
      // eslint-disable-next-line react/no-array-index-key
      <Menu.Item key={`submenu-${index}`}>
        <li className="sub-menu" style={{ padding: '5px' }}>
          <Link
            href={{
              pathname: '',
              query: router.query,
            }}
            locale={sub.url}
            scroll={false}
          >
            <Row styles={{ gap: 4 }}>
              {sub.icon}
              <a style={{ color: theme.colors.primary.main }}>{headerTranslate[locale][sub.title]}</a>
            </Row>
          </Link>
        </li>
      </Menu.Item>
    ));

  return (
    <CDropdown
      containerId="header"
      placement={DropdownPlacement.BottomCenter}
      items={menuLanguage(languageNavbar.submenu)}
    >
      <Row width="fit-content" styles={{ gap: 4 }}>
        {headerTranslate[locale].icon}
        <a style={{ color: theme.colors.primary.main }}>{headerTranslate[locale][languageNavbar.title]}</a>
      </Row>
    </CDropdown>
  );
};

export default LanguageDropdown;
