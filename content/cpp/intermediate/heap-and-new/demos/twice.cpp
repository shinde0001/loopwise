#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
};

int main() {
    Cabin* c = new Cabin(4);
    Cabin* backup = c;
    std::cout << "Cabin " << backup->number_ << " has a backup\n";
    delete c;
    delete backup;
    return 0;
}
