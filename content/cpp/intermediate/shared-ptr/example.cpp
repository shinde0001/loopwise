#include <iostream>
#include <memory>

class Forecast {
public:
    explicit Forecast(int wind) : wind_(wind) { std::cout << "Forecast made\n"; }
    ~Forecast() { std::cout << "Forecast gone\n"; }
    int wind() const { return wind_; }

private:
    int wind_;
};

class Screen {
public:
    explicit Screen(std::shared_ptr<Forecast> f) : forecast_(f) {}
    int wind() const { return forecast_->wind(); }

private:
    std::shared_ptr<Forecast> forecast_;
};

int main() {
    auto f = std::make_shared<Forecast>(45);
    Screen top(f);
    Screen bottom(f);
    std::cout << "Owners: " << f.use_count() << "\n";
    f.reset();
    std::cout << "Top: " << top.wind() << ", bottom: " << bottom.wind() << "\n";
    return 0;
}
