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

void check(int number) {
    Cabin c(number);
    std::cout << "Checking cabin " << c.number_ << "\n";
}

int main() {
    Cabin first(1);
    {
        Cabin second(2);
        std::cout << "In the block\n";
    }
    check(3);
    Cabin fourth(4);
    std::cout << "End of main\n";
    return 0;
}
