#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() {
        std::cout << "Cabin " << number_ << ": goodbye\n";
    }
};

void show(Cabin c) {
    std::cout << "Showing cabin " << c.number_ << "\n";
}

int main() {
    Cabin mine(4);
    show(mine);
    std::cout << "Back in main\n";
    return 0;
}
