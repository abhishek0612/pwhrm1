package racademy.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.List;

public class DashboardPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final By productCards = By.cssSelector(".card-body");
    private final By productTitle = By.cssSelector("b");
    private final By addToCartButton = By.xpath(".//button[contains(., 'Add To Cart')]");
    private final By cartLink = By.cssSelector("[routerlink*='cart']");

    public DashboardPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    public void searchProductAddCart(String productName) {
        wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(productCards));
        List<WebElement> cards = driver.findElements(productCards);

        for (WebElement card : cards) {
            String title = card.findElement(productTitle).getText().trim();
            if (title.equalsIgnoreCase(productName.trim())) {
                card.findElement(addToCartButton).click();
                return;
            }
        }
        throw new IllegalStateException("Product not found in dashboard: " + productName);
    }

    public void navigateToCart() {
        wait.until(ExpectedConditions.elementToBeClickable(cartLink)).click();
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("tbody")));
    }
}
