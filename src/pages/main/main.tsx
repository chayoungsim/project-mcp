import Button from '../../components/ui/Button'

const main = () => {
    return (
      <main>
        <Button>버튼정의</Button>
        <Button variant="secondary" size="lg">버튼</Button>
        <Button variant="link" size="icon">
            <span>버튼 </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none">
              <path d="M0.666992 10.1875L10.918 1M2.04297 1H11.7682M10.793 1L10.793 10.375" stroke="currentColor" strokeWidth="2"></path>
            </svg>
        </Button>
      </main>
    )
    
};

export default main;
