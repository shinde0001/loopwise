#include <iostream>
#include <memory>

class Forecast {
public:
    explicit Forecast(int wind) : wind_(wind) {}
    int wind() const { return wind_; }

private:
    int wind_;
};

class Screen {
public:
    explicit Screen(std::unique_ptr<Forecast> f) : forecast_(std::move(f)) {}

private:
    std::unique_ptr<Forecast> forecast_;
};

int main() {
    auto f = std::make_unique<Forecast>(45);
    Screen top(std::move(f));
    Screen bottom(f);
    return 0;
}
