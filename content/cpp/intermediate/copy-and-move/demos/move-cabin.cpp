#include <iostream>
#include <memory>
#include <utility>
#include <vector>

class Brake {
public:
    bool tested() const { return true; }
};

class Cabin {
public:
    explicit Cabin(int number) : number_(number), brake_(std::make_unique<Brake>()) {}
    int number() const { return number_; }
    bool has_brake() const { return brake_ != nullptr; }

private:
    int number_;
    std::unique_ptr<Brake> brake_;
};

int main() {
    Cabin c4(4);
    std::vector<Cabin> test_track;
    test_track.push_back(std::move(c4));
    std::cout << "On the track: cabin " << test_track[0].number() << "\n";
    std::cout << "Brake on the track: " << (test_track[0].has_brake() ? "yes" : "no") << "\n";
    std::cout << "Brake left in c4: " << (c4.has_brake() ? "yes" : "no") << "\n";
    return 0;
}
