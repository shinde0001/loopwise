#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Station;

struct Cabin {
    int number_ = 0;
    std::weak_ptr<Station> station_;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "cabin " << number_ << " gone\n"; }
};

struct Station {
    std::string name_;
    std::vector<std::shared_ptr<Cabin>> cabins_;
    explicit Station(std::string name) : name_(name) {}
    ~Station() { std::cout << "station " << name_ << " gone\n"; }
};

int main() {
    auto valley = std::make_shared<Station>("Valley");
    auto c = std::make_shared<Cabin>(1);
    c->station_ = valley;
    valley->cabins_.push_back(c);
    if (auto s = c->station_.lock()) {
        std::cout << "cabin 1 belongs to " << s->name_ << "\n";
    }
    std::cout << "end of main\n";
    return 0;
}
