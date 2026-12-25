#include <iostream>
#include <memory>

struct Wind {
    int value_ = 0;
    explicit Wind(int value) : value_(value) {}
    ~Wind() { std::cout << "wind sensor switched off\n"; }
};

int main() {
    auto first = std::make_shared<Wind>(30);
    auto second = first;
    std::weak_ptr<Wind> watch = first;
    std::cout << "owners: " << watch.use_count() << "\n";
    first.reset();
    std::cout << "owners: " << watch.use_count() << "\n";
    second.reset();
    std::cout << "owners: " << watch.use_count() << "\n";
    std::cout << "expired: " << (watch.expired() ? "yes" : "no") << "\n";
    return 0;
}
