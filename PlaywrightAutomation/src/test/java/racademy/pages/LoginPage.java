package racademy.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public class LoginPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final By emailInput = By.id("userEmail");
    private final By passwordInput = By.id("userPassword");
    private final By loginButton = By.cssSelector("[name='login']");
    private final By dashboardVisible = By.cssSelector(".card-body");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    public void goTo() {
        driver.get("https://rahulshettyacademy.com/client/#/auth/login");
        wait.until(ExpectedConditions.visibilityOfElementLocated(emailInput));
    }

    public void validLogin(String username, String password) {
        driver.findElement(emailInput).sendKeys(username);
        driver.findElement(passwordInput).sendKeys(password);
        driver.findElement(loginButton).click();
        wait.until(ExpectedConditions.visibilityOfElementLocated(dashboardVisible));
    }
}
