package racademy.tests;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import racademy.pages.CartPage;
import racademy.pages.DashboardPage;
import racademy.pages.LoginPage;

public class RacademyLoginTest {
    private WebDriver driver;

    @BeforeEach
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    @AfterEach
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    public void shouldLoginAndAddProductToCart() {
        LoginPage loginPage = new LoginPage(driver);
        DashboardPage dashboardPage = new DashboardPage(driver);
        CartPage cartPage = new CartPage(driver);

        loginPage.goTo();
        loginPage.validLogin("abhijames2@yopmail.com", "Test@123");

        dashboardPage.searchProductAddCart("ZARA COAT ");
        dashboardPage.navigateToCart();

        Assertions.assertTrue(cartPage.isProductInCart("ZARA COAT "), "Expected product to be present in cart");
    }
}
