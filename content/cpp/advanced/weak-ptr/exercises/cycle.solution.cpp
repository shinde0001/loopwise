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
    void report() const;
};

struct Station {
    std::string name_;
    std::vector<std::shared_ptr<Cabin>> cabins_;
    explicit Station(std::string name) : name_(name) {}
    ~Station() { std::cout << "station " << name_ << " gone\n"; }
};

int main() {
    auto station = std::make_shared<Station>("Valley");
    std::vector<std::shared_ptr<Cabin>> moving;
    std::string order;
    int number = 0;
    while (std::cin >> order >> number) {
        if (order == "add") {
            auto c = std::make_shared<Cabin>(number);
            c->station_ = station;
            station->cabins_.push_back(c);
            moving.push_back(c);
        } else if (order == "where") {
            for (const auto& c : moving) {
                if (c->number_ == number) {
                    c->report();
                }
            }
        } else if (order == "close") {
            station.reset();
        }
    }
    std::cout << "end of the day\n";
    return 0;
}

void Cabin::report() const {
    if (auto s = station_.lock()) {
        std::cout << "cabin " << number_ << " belongs to " << s->name_ << "\n";
    } else {
        std::cout << "cabin " << number_ << " has no station\n";
    }
}
