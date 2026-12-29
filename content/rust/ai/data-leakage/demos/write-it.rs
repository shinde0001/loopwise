struct Record {
    ticket: u32,
    label: u32,
}

fn main() {
    let train = [
        Record { ticket: 1, label: 0 },
        Record { ticket: 2, label: 1 },
        Record { ticket: 3, label: 7 },
        Record { ticket: 4, label: 0 },
        Record { ticket: 5, label: 1 },
        Record { ticket: 6, label: 7 },
    ];
    let test = [
        Record { ticket: 3, label: 7 },
        Record { ticket: 7, label: 0 },
        Record { ticket: 5, label: 1 },
        Record { ticket: 8, label: 7 },
    ];

    let mut shared = 0;
    for t in &test {
        if train.iter().any(|r| r.ticket == t.ticket) {
            println!("ticket {} (digit {}) is in both parts", t.ticket, t.label);
            shared += 1;
        }
    }
    println!("{} of {} test records are not new", shared, test.len());
}
