#include <iostream>
#include <memory>

class Forecast {
public:
    int wind() const { return 45; }
};

void show_copy(std::shared_ptr<Forecast> f) {
    std::cout << "By value: " << f.use_count() << " owners\n";
}

void show_look(const Forecast& f) {
    std::cout << "By reference: wind " << f.wind() << "\n";
}

int main() {
    auto f = std::make_shared<Forecast>();
    show_copy(f);
    show_look(*f);
    std::cout << "In main: " << f.use_count() << " owner\n";
    return 0;
}
