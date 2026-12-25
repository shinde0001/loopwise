#include <iostream>
#include <string>
#include <vector>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

    void add(const std::string& name, int seats) {
        names_.push_back(name);
        seats_taken_ += seats;
    }

    int free_seats() const { return seats_ - seats_taken_; }
    const std::vector<std::string>& names() const { return names_; }

private:
    int seats_ = 0;
    int seats_taken_ = 0;
    std::vector<std::string> names_;
};

// Only looks at the cabin, so it takes a reference to a const cabin.
void report(const Cabin& cabin) {
    std::cout << "free: " << cabin.free_seats() << "\n";
    for (const std::string& name : cabin.names()) {
        std::cout << "- " << name << "\n";
    }
}

int main() {
    Cabin cabin(8);
    std::string name;
    int seats = 0;
    // Each booking is typed as: name seats
    while (std::cin >> name >> seats) {
        cabin.add(name, seats);
    }
    report(cabin);
    return 0;
}
