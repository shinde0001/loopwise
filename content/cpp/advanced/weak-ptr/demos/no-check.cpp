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
    control.reset();
    std::cout << "screen shows " << screen.lock()->value_ << "\n";
    return 0;
}
