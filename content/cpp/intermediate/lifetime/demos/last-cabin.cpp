#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
};

int main() {
    const Cabin* last = nullptr;
    for (int i = 1; i <= 3; i++) {
        Cabin c(i);
        last = &c;
    }
    std::cout << "Last checked: cabin " << last->number_ << "\n";
    return 0;
}
