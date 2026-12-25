#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    Cabin* c = new Cabin(1);
    c = new Cabin(2);
    delete c;
    std::cout << "End of main\n";
    return 0;
}
