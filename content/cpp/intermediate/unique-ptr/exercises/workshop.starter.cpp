#include <iostream>
#include <memory>
#include <string>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << " leaves\n"; }
};

int main() {
    std::unique_ptr<Cabin> waiting;
    std::unique_ptr<Cabin> workshop;
    std::string order;
    while (std::cin >> order) {
        if (order == "arrive") {
            int number = 0;
            std::cin >> number;
        } else if (order == "repair") {
        } else if (order == "done") {
        }
    }
    return 0;
}
