#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

int main() {
    auto control = std::make_shared<Wind>(42);
    std::weak_ptr<Wind> screen = control;
    if (std::shared_ptr<Wind> w = screen.lock()) {
        control.reset();
        std::cout << "control room: switched off\n";
        std::cout << "screen: wind " << w->value_ << "\n";
    }
    std::cout << "after the if\n";
    return 0;
}
