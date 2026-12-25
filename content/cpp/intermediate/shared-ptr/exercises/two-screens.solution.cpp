#include <iostream>
#include <memory>
#include <string>

class Forecast {
public:
    explicit Forecast(int wind) : wind_(wind) {}
    ~Forecast() { std::cout << "Forecast " << wind_ << " gone\n"; }
    int wind() const { return wind_; }

private:
    int wind_;
};

class Screen {
public:
    void take(std::shared_ptr<Forecast> f) { forecast_ = f; }
    std::string text() const {
        if (!forecast_) {
            return "none";
        }
        return std::to_string(forecast_->wind());
    }

private:
    std::shared_ptr<Forecast> forecast_;
};

int main() {
    std::shared_ptr<Forecast> current;
    Screen top;
    Screen bottom;
    std::string word;
    while (std::cin >> word) {
        if (word == "new") {
            int wind = 0;
            std::cin >> wind;
            current = std::make_shared<Forecast>(wind);
        } else if (word == "top") {
            top.take(current);
        } else if (word == "bottom") {
            bottom.take(current);
        } else if (word == "show") {
            std::cout << "top: " << top.text() << ", bottom: " << bottom.text() << "\n";
        }
    }
    return 0;
}
