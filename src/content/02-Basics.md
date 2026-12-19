---
title: Basics and Definitions
order: 1
---

# Basics and Definitions

> Often times, the most important practice in life is naming things that we know and moving forwards one step at a time...

Here is a brief run down of what the book will entail... that is, topics that will eventually build off of each other but I will firstly present them in a friendly way. Mainly because I personally like knowing what sort of pain I'm going to get myself into beforehand

I'll keep it brief for each, nothing technical but also keep an open mind on the ideas shared rather than drilling the concepts like flashcards. Please.

## Sequential Execution

Imagine stairs, we can climb one step, two step, however many steps at a time but the idea is that we needed to start somewhere (hopefully from the bottom), sometimes we might need to skip some stairs because someone spilled their drink, and sometimes we may find ourselves falling down the stairs because we stepped wrong and -- with sudden realization -- have to reclimb back to where we were with renewed vigor

The idea is that we have to execute a step forward to make progress up/down the stairs and to hopefully eventually stop beacuse no one wants to climb stairs forever

## Generality

We will continue to use the term _some_ like to describe _something_ as generically defined. A fork is a something, but so is a spoon, and a pumpkin for that matter. This is what we would like to call "spekaing generally" when we are not referring to a specific thing but rather any possible thing in itself

We can also draw on the basics of Algebra as most of us recall that f(x) = 2x where x is what we call a variable (more on variables later) but x could be any number

Don't be scared of _some_, treat it as a placeholder for now until we explore it more thoroughly

## Abstraction

Abstraction is like being vague or "speaking generally", sometimes when asked about some of my friends -- I personally leave out identifying characteristics like name, gender, etc... Obviously in terms of communication, that's not ideal but the whole thing is that if I were communicating to a person about a friend for reasons of say grabbing dinner, I don't need to tell them my friend's blood type.

It's all about choosing what to abstract/leave out in whichever context. With abstraction, we prioritize interchangeability and dynamicity for sake of simplicity

## Recursion

We often break down larger tasks into smaller and smaller tasks so to make our lives easier. If we want to make it a goal to climb 1000 stairs, we have to first identify when we have reached that goal (what we call a stopping condition) and how we approach climbing 1000 stairs to begin with

We can fundamentally break it down into this idea: at any given step, we have to take a step forward -- that's our smaller subgoal which we can achieve. When do we stop? Well when we've climbed 1000 steps of course! It's all about breaking down problems into subproblems we can solve repeatedly, and making progress after solving any subproblem so that we can stop eventually

## Collections

We all collect things, my CS degree is collecting dust as we speak and most normal people collect items they like. A collection is just a... well collection of items. A bag of apples collects apples, and more generically we can say a bag collects _something_ -- ideally that _something_ is the same because no one likes to mix apples and oranges right? Or is that just me...

Regardless, the idea is that we can generically store _something_ in _some collection_ where _something_ is ideally uniformly identified as a type of exactly that _something_ and nothing else, i.e. a collection of apples, coins, etc... in which that collection holds only apples, coins, etc... respectively

## Time Complexity

Doing _some_ amount of work requires time right? Climbing 10 stairs and climbing 1000 stairs both take time, though obviously it takes much longer to climb 1000 stairs. But what Time Complexity is actually concerned with is how fast you were climbing at stair 8 relative to stair 891. If you are familiar with calculus, we like to call this rate of growth.

And specifically for Computer Scientists (we tend to overthink and only about worst case scenario too), we consider largeness in the likes of infinity or a general placeholder when we know that a **number can change** -- we then denote a generic number as _some_ number _N_. Recall our previous example of f(x) = 2x, same idea but we like to operate under _N_ instead of x so we would say f(_N_) = 2_N_ purely for the sake of our own satisfaction.

And so we can say to climb _N_ stairs -- assuming we maintain a steady pace (no speeding up or slowing down) -- would be O(_N_) time

## Loops

Now that we've identified what a collection is, how is it that we can look through a given collection of items? Well if I had a bag of apples and wanted to check if it was a good bag of apples i.e. no worms in any given apple -- I would necessarily have to look through all apples in a given collection

And so, if we had _some_ number of apples, _N_ apples, then looking thorugh every apple would take O(_N_) time because we have to look at all _N_ apples. So to look through every apple, we'd have to loop through our collection and inspect each apple at a time until we have looked at every apple. Essentially the idea of doing _some_ amount of work per loop to make progress toward a stopping condition -- sound familiar?

## Maps

Guess what, there are different ways to collect things! We are now looking more towards what are some specialized collections that allow us to more efficiently do _some_ work. Think of maps as bookmarks in a book where we can say that the book is a collection of pages. We bookmark every single page and each page holds _some_ information.

Formally we can say a bookmark is a "key" that maps to a "value" which is the collection of words on that page. Most notably, "value" can be a singular value or a collection of values, or even a collection of a collection of values... and so on

The main takeaway is that the bookmark let's us immediately find a specific page which is more efficient than looking through every page until we find the specific page we were looking for

## References

When we reference something, it's almost as if we point a finger or arrow to _something_ to say that "this is what we are talkin about".

Oftentimes, we will use named variables to store references/information. Long story short, references point towards _something_ and oftentimes we use arrows.

## Functions

Recall f(_N_) = 2_N_, we call f(_N_) a function of _N_, specifically here 2_N_. The idea is using generality i.e. the placeholder _N_ to accomodate dynamic values -- for our purposes we shall call it a generalization of work done.

We oftentimes also abstract excessive logic into their own functions. Essentially black-boxing logic and naming it to make larger sequences of easier to read. Given _some_ deterministic input, we expect exactly _some_ deterministic output for all inputs. That is the point of functions

## Searching

Remember the example of checking if a bag of apples was good? That was a form of searching to see if any given apple had a worm in it which is equivalent to searching every apple and seeing if it was good. Searching usually requires looking through every single element in a given collection, and logic usually dictates when we can stop.

Though, if we can make assumptions about or if we know certain facts about the collection, then we can reduce our search space in our favor.

## Sorting

Still using the bag of apples example, we can sort a bag of apples based on size. The result would be a visual representation where either the smallest apple to largest or vice versa. Simply put, we sort thing every day. Though it gets more interesting when not done by a human being...

## Correctness

How do we know if we actually determined if a bag of apples was good or not? Well... we first had to define what it meant foa bag of apples to be good, then we checked that bag of apples did in fact satisfy our definition, therefore it is a good bag of apples.

What we did there was arguing why we were right with obvious hand waving, we don't have to worry too much about it for now. But know that you will probably end up arguing with yourself a lot in this book.