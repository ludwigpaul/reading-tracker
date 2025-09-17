import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
    body {
        margin: 0;
        font-family: 'Inter', 'Segoe UI', 'Roboto', 'Arial', sans-serif;
        background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
        color: #232946;
    }
`;

export const Container = styled.div`
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem 1rem;
`;

export const Header = styled.header`
  background: linear-gradient(90deg, #6366f1 0%, #06b6d4 100%);
  color: #fff;
  padding: 2rem 0 1.5rem 0;
  text-align: center;
  border-radius: 18px;
  margin-bottom: 2.5rem;
  box-shadow: 0 6px 32px rgba(99,102,241,0.15);
`;

export const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(6,182,212,0.10);
  padding: 2.2rem 2rem 2rem 2rem;
  margin-bottom: 2rem;
  transition: box-shadow 0.2s, transform 0.2s;
  &:hover {
    box-shadow: 0 8px 36px rgba(99,102,241,0.18);
    transform: translateY(-2px) scale(1.01);
  }
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  margin: 0;
  letter-spacing: -1px;
  font-weight: 800;
`;

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  @media (min-width: 700px) {
    flex-direction: row;
  }
`;

export const Sidebar = styled.aside`
  flex: 1;
  min-width: 220px;
  background: linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%);
  border-radius: 14px;
  padding: 1.2rem 1rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 12px rgba(6,182,212,0.07);
  ul {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0 0;
    li {
      padding: 0.5rem 0;
      font-weight: 500;
      color: #6366f1;
      transition: color 0.2s;
      cursor: pointer;
      &:hover {
        color: #06b6d4;
      }
    }
  }
`;

export const Content = styled.section`
  flex: 3;
`;

// Modern input and button styles
export const StyledInput = styled.input`
  display: block;
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.7rem 1rem;
  border: 1.5px solid #c7d2fe;
  border-radius: 8px;
  font-size: 1rem;
  background: #f1f5f9;
  transition: border 0.2s;
  &:focus {
    border-color: #6366f1;
    outline: none;
    background: #fff;
  }
`;

export const StyledTextarea = styled.textarea`
  display: block;
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.7rem 1rem;
  border: 1.5px solid #c7d2fe;
  border-radius: 8px;
  font-size: 1rem;
  background: #f1f5f9;
  min-height: 80px;
  resize: vertical;
  transition: border 0.2s;
  &:focus {
    border-color: #06b6d4;
    outline: none;
    background: #fff;
  }
`;

export const StyledButton = styled.button`
  background: linear-gradient(90deg, #6366f1 0%, #06b6d4 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  margin-top: 0.5rem;
  margin-right: 0.5rem;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(99,102,241,0.10);
  transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
  &:hover {
    background: linear-gradient(90deg, #06b6d4 0%, #6366f1 100%);
    transform: translateY(-2px) scale(1.03);
    box-shadow: 0 4px 16px rgba(6,182,212,0.13);
  }
  &:active {
    transform: scale(0.98);
  }
`;
