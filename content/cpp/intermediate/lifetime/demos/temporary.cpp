#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {
        std::cout << "Cabin " << number_ << ": hello\n";
    }
    ~Cabin() {
        std::cout << "Cabin " << number_ << ": goodbye\n";
    }
};

int main() {
    int n = Cabin(5).number_;
    std::cout << "The number was " << n << "\n";
    return 0;
}
