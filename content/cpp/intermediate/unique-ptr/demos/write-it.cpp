#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    auto first = std::make_unique<Cabin>(8);
    std::unique_ptr<Cabin> second;
    second = std::move(first);
    std::cout << "second owns cabin " << second->number_ << "\n";
    second.reset();
    std::cout << "End of main\n";
    return 0;
}
