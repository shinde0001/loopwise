#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

void show(const std::weak_ptr<Wind>& watch) {
    if (std::shared_ptr<Wind> w = watch.lock()) {
        std::cout << "screen: wind " << w->value_ << "\n";
    } else {
        std::cout << "screen: no sensor\n";
    }
}

int main() {
    auto control = std::make_shared<Wind>(42);
    std::weak_ptr<Wind> screen = control;
    std::cout << "owners: " << control.use_count() << "\n";
    show(screen);
    control.reset();
    std::cout << "expired: " << (screen.expired() ? "yes" : "no") << "\n";
    show(screen);
    return 0;
}
