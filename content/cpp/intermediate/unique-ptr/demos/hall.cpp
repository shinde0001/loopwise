#include <iostream>
#include <memory>
#include <vector>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
};

int main() {
    std::vector<std::unique_ptr<Cabin>> hall;
    hall.push_back(std::make_unique<Cabin>(1));
    hall.push_back(std::make_unique<Cabin>(2));
    auto extra = std::make_unique<Cabin>(3);
    hall.push_back(std::move(extra));
    for (const auto& c : hall) {
        std::cout << "Cabin " << c->number_ << " in the hall\n";
    }
    std::cout << "extra is " << (extra ? "full" : "empty") << "\n";
    return 0;
}
