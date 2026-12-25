#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Station;

class Cabin {
public:
    Cabin(int number, std::weak_ptr<Station> station) : number_(number), station_(station) {}
    ~Cabin() { std::cout << "Cabin " << number_ << " gone\n"; }
    void report() const;

private:
    int number_;
    std::weak_ptr<Station> station_;
};

class Station {
public:
    explicit Station(std::string name) : name_(name) {}
    ~Station() { std::cout << "Station " << name_ << " gone\n"; }
    std::string name() const { return name_; }
    void add(std::shared_ptr<Cabin> c) { cabins_.push_back(c); }
    void report() const {
        for (const auto& c : cabins_) {
            c->report();
        }
    }

private:
    std::string name_;
    std::vector<std::shared_ptr<Cabin>> cabins_;
};

void Cabin::report() const {
    std::cout << "Cabin " << number_ << " belongs to " << station_.lock()->name() << "\n";
}

int main() {
    int count = 0;
    std::cin >> count;
    auto station = std::make_shared<Station>("Valley");
    for (int i = 1; i <= count; i++) {
        station->add(std::make_shared<Cabin>(i, station));
    }
    station->report();
    return 0;
}
