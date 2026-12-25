#include <iostream>
#include <memory>

class Forecast {
public:
    explicit Forecast(int wind) : wind_(wind) {}
    ~Forecast() { std::cout << "Forecast " << wind_ << " gone\n"; }

private:
    int wind_;
};

int main() {
    auto a = std::make_unique<Forecast>(45);
    std::shared_ptr<Forecast> b(a.get());
    std::cout << "Two owners who do not know each other\n";
    return 0;
}
