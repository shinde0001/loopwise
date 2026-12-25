#include <string>
#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

int main() {
    std::shared_ptr<Wind> control;
    std::weak_ptr<Wind> screen;
    std::string order;
    while (std::cin >> order) {
        if (order == "on") {
            int value = 0;
            std::cin >> value;
            control = std::make_shared<Wind>(value);
            screen = control;
        } else if (order == "off") {
            control.reset();
        } else if (order == "show") {
            if (std::shared_ptr<Wind> w = screen.lock()) {
                std::cout << "screen: wind " << w->value_ << "\n";
            } else {
                std::cout << "screen: no sensor\n";
            }
        }
    }
    return 0;
}
