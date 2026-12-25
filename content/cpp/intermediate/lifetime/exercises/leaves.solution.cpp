#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() {
        std::cout << "Cabin " << number_ << " leaves\n";
    }
};

int main() {
    int n = 0;
    while (std::cin >> n) {
        Cabin c(n);
        std::cout << "Cabin " << c.number_ << " checked\n";
    }
    std::cout << "All checked\n";
    return 0;
}
