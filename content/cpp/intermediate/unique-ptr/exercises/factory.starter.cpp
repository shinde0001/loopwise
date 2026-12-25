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

int main() {
    int number = 0;
    while (std::cin >> number) {
        std::cout << number << "\n";
    }
    return 0;
}
