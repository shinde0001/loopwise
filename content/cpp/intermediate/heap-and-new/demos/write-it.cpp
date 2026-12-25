#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void inspect() {
    Cabin local(5);
    Cabin* far = new Cabin(6);
    std::cout << "Inspecting " << local.number_ << " and " << far->number_ << "\n";
    delete far;
}

int main() {
    inspect();
    std::cout << "Done\n";
    return 0;
}
