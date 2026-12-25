#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

int main() {
    auto control = std::make_shared<Wind>(42);
    Wind* screen = control.get();
    control.reset();
    std::cout << "screen shows " << screen->value_ << "\n";
    return 0;
}
