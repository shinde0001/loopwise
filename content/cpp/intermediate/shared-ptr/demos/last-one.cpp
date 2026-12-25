#include <iostream>
#include <memory>

class Forecast {
public:
    Forecast() { std::cout << "Forecast made\n"; }
    ~Forecast() { std::cout << "Forecast gone\n"; }
};

int main() {
    std::shared_ptr<Forecast> outer;
    {
        auto inner = std::make_shared<Forecast>();
        outer = inner;
        std::cout << "Inside the block: " << inner.use_count() << " owners\n";
    }
    std::cout << "After the block: " << outer.use_count() << " owner\n";
    outer.reset();
    std::cout << "After reset: " << outer.use_count() << " owners\n";
    return 0;
}
