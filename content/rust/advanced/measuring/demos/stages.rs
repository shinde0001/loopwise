fn find(list: &[u32], want: u32, steps: &mut u32) -> bool {
    for item in list {
        *steps += 1;
        if *item == want {
            return true;
        }
    }
    false
}

fn main() {
    let mut bookings: Vec<u32> = Vec::new();
    for i in 0..1000 {
        bookings.push((i * 37) % 1009);
    }

    let mut check_steps = 0;
    for b in &bookings {
        check_steps += 1;
        if *b > 5000 {
            println!("bad booking");
        }
    }

    let mut sort_steps = 0;
    bookings.sort_by(|a, b| {
        sort_steps += 1;
        a.cmp(b)
    });

    let mut search_steps = 0;
    let mut found = 0;
    for i in 0..200 {
        if find(&bookings, (i * 5) % 1009, &mut search_steps) {
            found += 1;
        }
    }

    let total = check_steps + sort_steps + search_steps;
    println!("check:  {:>6} steps ({}%)", check_steps, check_steps * 100 / total);
    println!("sort:   {:>6} steps ({}%)", sort_steps, sort_steps * 100 / total);
    println!("search: {:>6} steps ({}%)", search_steps, search_steps * 100 / total);
    println!("found {} of 200", found);
}
