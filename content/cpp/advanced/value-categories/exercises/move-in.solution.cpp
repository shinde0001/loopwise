#include <deque>
#include <iostream>
#include <string>

struct Ticket {
    std::string name_;
    explicit Ticket(std::string name) : name_(name) {}
    Ticket(const Ticket& other) : name_(other.name_) { std::cout << "copy of " << name_ << "\n"; }
    Ticket(Ticket&& other) : name_(std::move(other.name_)) { std::cout << "move of " << name_ << "\n"; }
};

class Archive {
public:
    void keep(const Ticket& t) {
        tickets_.push_back(t);
    }
    void keep(Ticket&& t) {
        tickets_.push_back(std::move(t));
    }
    std::size_t size() const {
        return tickets_.size();
    }

private:
    std::deque<Ticket> tickets_;
};

int main() {
    Archive archive;
    std::string name;
    while (std::cin >> name) {
        Ticket t(name);
        archive.keep(std::move(t));
    }
    std::cout << archive.size() << " tickets kept\n";
    return 0;
}
