#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void show(const Cabin& c) {
    std::cout << "Cabin " << c.number_ << " is ready\n";
}

std::unique_ptr<Cabin> make_cabin(int number) {
    if (number < 1 || number > 12) {
        return nullptr;
    }
    return std::make_unique<Cabin>(number);
}

int main() {
    int number = 0;
    while (std::cin >> number) {
        std::unique_ptr<Cabin> c = make_cabin(number);
        if (!c) {
            std::cout << number << ": no such cabin\n";
            continue;
        }
        show(*c);
    }
    return 0;
}
