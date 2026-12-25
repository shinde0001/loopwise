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

private:
    std::deque<Ticket> tickets_;
};

int main() {
    Archive archive;
    std::string order;
    std::string name;
    while (std::cin >> order >> name) {
        if (order == "keep") {
            Ticket t(name);
            archive.keep(t);
            std::cout << "desk keeps " << t.name_ << "\n";
        } else if (order == "send") {
            Ticket t(name);
            archive.keep(std::move(t));
        } else if (order == "new") {
            archive.keep(Ticket(name));
        }
    }
    return 0;
}
