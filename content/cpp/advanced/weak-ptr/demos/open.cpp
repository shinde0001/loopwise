#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

int main() {
    auto control = std::make_shared<Wind>(42);
    std::shared_ptr<Wind> screen = control;
    control.reset();
    std::cout << "control room: switched off\n";
    std::cout << "screen still shows " << screen->value_ << "\n";
    std::cout << "end of main\n";
    return 0;
}
