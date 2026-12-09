import styled from 'styled-components';

interface NavProps {
  $scrollPosition: number;
  $collapsed: boolean;
  $colors?: { bg: string };
}

const Nav = styled.nav<NavProps>`
  background: ${(props) =>
    props.$collapsed === true || props.$scrollPosition > 10 ? 'rgba(22, 24, 29, 0.92)' : 'transparent'};
  backdrop-filter: ${(props) => (props.$collapsed || props.$scrollPosition > 10 ? 'blur(16px)' : 'none')};
  border-bottom: 1px solid ${(props) => (props.$scrollPosition > 10 ? 'rgba(171, 178, 191, 0.16)' : 'transparent')};
  box-shadow: ${(props) => (props.$scrollPosition > 10 ? '0 10px 30px -18px rgba(0, 0, 0, 0.65)' : 'none')};
`;

export { Nav };
