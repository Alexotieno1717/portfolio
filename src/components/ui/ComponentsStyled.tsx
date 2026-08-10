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
`;

export { Nav };
