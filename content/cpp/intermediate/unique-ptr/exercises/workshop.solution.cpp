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
            if (waiting) {
                std::cout << "The waiting place is taken\n";
            } else {
                waiting = std::make_unique<Cabin>(number);
                std::cout << "Cabin " << number << " waits\n";
            }
        } else if (order == "repair") {
            if (!waiting) {
                std::cout << "Nothing waits\n";
            } else if (workshop) {
                std::cout << "The workshop is busy\n";
            } else {
                workshop = std::move(waiting);
                std::cout << "Cabin " << workshop->number_ << " in the workshop\n";
            }
        } else if (order == "done") {
            if (workshop) {
                workshop.reset();
            } else {
                std::cout << "The workshop is empty\n";
            }
        }
    }
    return 0;
}
