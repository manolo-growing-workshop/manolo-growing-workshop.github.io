**Stéphane Rivaud**
*00:06*
Whether it would be of a better understand better understanding of the optimization process process or just to get better empirical results for neural networks that could be useful. And maybe let's start let's let's start with maybe the order of the chronological order of presentation of today maybe by So we start by maybe with Rupert.

**Rupert Mitchell**
*00:31*
Like I think that has been like a slide was people doing big companies with very big neural networks. Do you try that project conference? That's what we've got. But the if we had like if maybe it was really nice, I'm not sure. But like the having a nice having a sufficiently good understanding of how changing like how adding layers or changing the model to retraining for a very big model works or study this in a small case and like have some confidence that you were actually going to this is actually gonna work well like it would like would actually work well so it's so it's so like assuming you can't afford have some good idea like what properties what we would need to see in this case how you would design your small case so it's an it actually scale

**Stéphane Rivaud**
*01:32*
So let me let me summer out. So you're saying like we should better understand like first small neural networks?

**Rupert Mitchell**
*01:42*
Given that in fact people are fit and doing things like changing the number of layers during range for very very large things. Having some what like supplies that run in the network is quite useful for very very large network We would like to be able to study this, but we can't afford very big networks. So like a thing which would be nice to have would be some mapping, right?

*02:00*
Between like cases we can in fact study is the very brief big cases yeah, but yeah, this is less of a this is how much what extent is can actually be done with small. But like I think which would make it much easier to like make progress on that. but that's the matter like matters for the replay stuff.

*02:19*
What properties would your small test case have to have such that the actually expect but maybe you observe your growing network Because naively I don't use crew to my except on well. But it then like works well on like some God forsaken datasets

**Stéphane Rivaud**
*02:39*
Like we would be talking about like maybe criterion or ideas that would actually

**Rupert Mitchell**
*02:44*
scale which family of models like scalable and like maybe you have to maybe there are ways in which more small models inefficient as a small model, like ways you have like ways to you would set up the pre-training in order for it to like be more representative, as opposed to just trying to choose just more as much as possible. Right. Because like the natural thing to do was Well you can get do well with the small model for the most unique model that they can.

*03:12*
But it is a slightly different objective because it's very easy to spend your time trying to get the best model, like the best performance with your small model. And this is like not the same objective as like having the small model. Be representative of the large model sucks that being a problem.

**Stéphane Rivaud**
*03:25*
I see.

**Alex Davey**
*03:26*
I think it's I think it's interesting to note that if you look at like the growing literature in general, I think you see that there is like a distinction between methods which are applied to trans Transformers and methods which are applied to non-transformer models. And actually one question I was going to ask later, but then it kind of seems to be inappropriate time is like, is this the do people think that this This is because just because there are different academic circles we're working on these topics or is there like some fundamental difference and like what is the what What is the bridge between the two? Like what can we expect to transfer?

**Kaitlin Maile**
*04:06*
I have input on this. I guess so. Feel free either panelists to go back to the original question after this.

*04:16*
As someone that's worked both in the transformer space and in the non-transformer space, I think there's interesting questions in both, but a lot of interesting questions in the non transformer space kind of wash out do we necessarily want one more neuron in our transformer when that neuron probably doesn't make a great big difference in the final metrics of Somebody training that transformer might care about anyway. We could probably just throw a little bit more compute at it from the get-go and just have a static architecture and probably get better performance metrics in the end. But we still want to understand what's going on in that transformer or in a smaller transformer.

*05:00*
So I think both research directions do have merit and I would love to see more research directions that span both where there's experiments using the same methods on a tiny model, on a mid-sized model, on a transformer.

**Stéphane Rivaud**
*05:20*
Okay And would you have like your personal let's say taste on which next problem we should tackle first, in order to maybe clear out our understanding on this?

**Kaitlin Maile**
*05:30*
I guess I'm a bit biased and would love to see more dimensions of growth. So like my talk showed there's this whole new dimension of growth, but I I haven't really seen anybody considering. And there's there are many ways that have been explored of like where and how to grow networks And it would be great to see kind of more dimensions. How can you combine more strategies together? How can you search over larger architecture spaces, etc. Okay.

**Pierre Wolinski**
*06:11*
Yes, about the initial question. So as we saw here it's pruning and growing are things that are difficult to tackle theoretically. It's so one of the things that are I think fundamental to To do better in growing is understanding better what is happening in during training in a neural network.

*06:51*
For instance, What is the specific role of each layer for instance is a neur in a neural network? There are several empirical evidence that The layer that at the beginning of the neural network, for instance, are structurally different from the ones that are at the end. So it's not equivalent to add, for instance, if you want to grow to add a layer.

*07:20*
It's not the same th the same thing to add it at the beginning or add it at the end. So we we have to understand a bit better the whole dynamics and the specific role of each part of the network before understanding how to grow layers to add neurons in which layer etc And there is also the role of the tip of computing units. You were talking about the transformers, which are structurally different of feedforward neurons but we have also to understand things about the convolutional units size of the convolutional canals for instance selectioning them And maybe there is something to understand about the bias imposed by the structure.

*08:24*
of either the convolutionary units. We are a bit used to that but for the transformers the self-attention layers for instance. I'm not sure if we have a clear intuition of why it's really working well.

*08:42*
context so for me that's what we have to do before understanding growing better

**Stéphane Rivaud**
*08:53*
Okay. So I as I understand it, like you so I understand the fact that we should maybe more study like individual layers. But that's there there's something actually interesting that you're mentioning with respect to the role of initial layers in the neural network, which seems to have like a distinct role rather than the middle layers.

*09:12*
So maybe I will next pass the the the question to Guillaume which might have a bit of experience. Actually, because it relates to the to the remark of Pierre Wolinski, saying that We have maybe a poor theoretical understanding of what's happening and literally I don't I don't think I've ever seen any theoretical justification for why the the neur the first layer of a neural network seems to have like a distinct role they they're not really interchangeable while middle layer seems to be a bit more interchangeable but this also seems to be like an empirical observation and I feel that there is a quite some gap between phenomena that we observe empirically and what the theory is able to explain right now so I think that's why this is for us a bit important to understand Where should we drive our research and our understanding? What are the most basic facts that we would like to be explaining?

*10:16*
Okay.

**Rupert Mitchell**
*10:22*
Well, just on the topic itself, but Pierre

**Guillaume Charpiat**
*10:25*
was So I'm wondering like when the first layers and last layers are quite different, it can be for many reasons. It can be like if your network is like special, like it's special like influx for different precision with different for sure you don't expect the same kind of filters at the pixel level and in the semantic part but otherwise it could be also related to just the optimization technique. Maybe if once one day we change a bit the architecture, the way we optimize the product, it could be the structure we observe will change also.

**Stéphane Rivaud**
*11:00*
My first guess would be to my first guess would be that if you observe some kind of empirical phenomenon like that, this could justify maybe some structure in the when we for example try to compute a core a Fisher information matrix and that maybe we could try to exploit that structure to make better approximation of the the full Fisher information matrix. And but there seems to it's it's hard to approach the problem from a theoretical angle and just come up with maybe a particular structure that would be justified because the first and last year and the middle layers would have different roles. So my question would be more like yeah what What is the what is the first area like let's say more from a either from a theoretical or practical point of view, yeah, what are the some basic facts that we would like to see explained actually to get some anymore

**Rupert Mitchell**
*12:00*
in this case with like the same scales where like in principle it feels like the components are the same as beginning and at the end. But in fact you see that the roles are different. Like my first guess is something like there's a certain number of serial steps required to compute any given feature.

*12:15*
And if some neuron requires as its inputs something which took like three steps to create, like it must live at least three steps deep into the network. Right. And then or then if and then alternatively if some neuron produces an output, which is only useful after say four steps of further work, it must be at least four layers deep from the end into the network.

*12:36*
So like perhaps there's some way of like talking about which kinds of computation have to live at least so deep or at least so shallow. Into the network that could explain this but then like now you've got to start talking about like you now you've got to make the the thing where i wave my hands and said steps

**Stéphane Rivaud**
*12:54*
Not necessarily, but I would I would I would argue that we would then need to take into account the remark of the remark of Pierre because we just talk about steps and different layers that you would be maybe want to stack might not have the same expressivity in them represent the same thing so the depths of the computation might vary with respect to the the operations that are involved within

**Rupert Mitchell**
*13:14*
I mean I said like I said like assume that all the layers were the same Like take like take like a transformer in which all the layers are the same. Okay, and then and then we say we have this case where still the layers do different things. And I was trying to answer the question, why would it be the case that the layers do to like systematically do different things even if all the layers are the same.

**Stéphane Rivaud**
*13:30*
So that would give us at least like a constraint on the the minimal let's say some requirements that our network maybe needs to to pull Yeah. Let's say like a minimum depth.

**Rupert Mitchell**
*13:38*
Yeah, or or suppose if you ask about the Fisher, like suppose certain kinds of features tend to be more likely to have certain kinds of Fisher structure, it might tell you where you might be looking at this symphon where you see this structure in different ways. But yeah I was just trying to gesture why you might see this effect, whether you get different kinds of features at different types.

**Guillaume Charpiat**
*14:00*
As Kaitlin was saying adding a neuron to the transformer maybe in about one case right but maybe adding a head to a transformer is something different So the question is like is it worth like adding a neural somewhere, adding a layer to the network, adding head, adding one more step in reasoning and of reality adding one known agent in the system in which it's see like actually if we want to have an impact so for regarding the perks question like want to have an impact one day maybe we have to actually consider the whole icon that is used these days and when we speak about growth you can be really anywhere like adding an expert adding an agent like and how to know at which location is the most agent to add something now

**Stéphane Rivaud**
*14:49*
So there might be different scales that would like the adding operation would bring valuable value valuable capacity of flexibility.

**Guillaume Charpiat**
*14:58*
Yeah, it would be how do I spot that it's more interesting to add right now at this level than at that one. So if you can install that answer that it's a and to be able to add the the optimal level

**Alex Davey**
*15:13*
There's a somewhat related question in the like user-submitted questions, which is that's like do you see growing architectures being a common practice in the future. And do you or do you think that we will keep training like these billions of parameter models from scratch? And

**Kaitlin Maile**
*15:33*
I guess that's the dream of probably hopefully everyone in this room that growing architectures become the norm and that we are just constantly reinitializing from scratch, throwing them away once they're a few days out of date. And yeah, that's kind of the challenge to the researchers in this room. how do we make growing mainstream and how do we make it easily accessible? And I think the efforts put forth by like your group where you have this like library of growing methods that everybody's collaborating on, making it open are hopefully helping with that. And then also the work of everybody in this room towards publishing research in the area, working in this area, all contribute. But obviously there's still a gap between some open source repos and some research papers to how do we become as well-cited as Adam or as attention is all you need

**Rupert Mitchell**
*16:36*
You said like are we gonna do the growing thing or are we gonna have these like massive tens of billion parameter models? And the answer might be ten billion is very small compared to the the size of our pre-train, we start at 10 billion and then we go up to like way more than 10 billion. It could be that there are growing techniques which like make sense when changing a 10 billion growing going from 10 billion up to 10 trillion that like don't make sense when going from like 10 million to 10 billion and that like you end up seeing like growth is useful but like using these methods that you can't study because it's useful when you like these methods are useful for going like 10 billion to 10 trillion also Like like the the kinds of things which are large enough are small enough that you can store like change like the things that it makes sense to carry around during training like change depending on how I was talking to someone at someone at OpenAI about like about the about second order methods and he was like, oh yeah, we can just like store a low-rank approximation for full Hessian.

*17:28*
I'm like, what? Because like every one of those low-rank things is like like size of like model parameters, right? He's like, yeah, no, we just like I seem fine.

*17:35*
It's just like store a thousand copies of the model and I'm like your model is massive. And he's like, yes, but like I need to split it over so many GPUs. I have so much money memory.

*17:41*
I don't care. I said money. Yeah, no. He also does that.

*17:43*
But no no like you've got that much memory that like, you know you can just like have a thousand copies of your model and this is free or like near free, then like the like the kind of things you can do is different, right? But

**Stéphane Rivaud**
*17:55*
There's there's a very very specific question that I have in mind with respect to this. And it's also related maybe to the to the difference between what we have in the transformer community versus outside the transformer community communities. So from what I understand is like the transformer community is mainly driven by the scaling laws because you can scale the the size of your model if you have a bet if you have a bigger data set and get better validation losses.

*18:20*
And there's a limitation in many many growing methods like only few addresses this is that often we try to add neurons We do not try to increase the size of the network by a certain factor, which means that we have additive increase in size. And the scaling laws basically tells you that you can double the size. of the network if you have double the data.

*18:47*
So you you pretty much have an exponential sweep in sizes. And so that's also related to when you have 10 million 10 billion parameters, does one count might be less relevant than does adding a fraction of the parameter count that I already have might be more relevant. We might need methods that are able to span a wider range of architecture sizes maybe to to maybe account for scale effects like nice nice better network but that would be would would need to be reached within maybe a thousand growth step if we only do it added So maybe there is also this this area, but I don't know if you if personally you've thought about this model sizes that you're able to sweep during growth And if you have any feedback, this I'll be glad to hear.

*19:43*
But it might not be the first question that you wonder.

**Guillaume Charpiat**
*19:47*
I'm thinking that right now we're still at the the moment we are we are exploring like how to make growth work. Okay. But indeed one day we'll have to say okay growth is worse in this setting, not in that setting. like maybe maybe that if you know that you have to double the size every certain book epoch like because you are doubling the size of the LLM I don't know maybe growth is not useful or maybe it is actually okay but we have we'll have to to provide guidelines at some point To say when it's better just to add like lots of random neurons and whatever or to grow.

**Stéphane Rivaud**
*20:20*
And then with respect to this, this there is there is a question that we actually have. But I will bring it by something that has been lacking in this workshop is that I didn't see a lot of people arguing against each other while someone having an intuition and someone else saying that no it doesn't I would love to see that happening because I'm sure that could be easy to reach. And suppose this happens.

*20:47*
The question is how could we settle down these debates? And the real question is I personally feel that it's very difficult to work on growing neural networks because you could implement it in several ways. A lot of the times the experiments in the paper, if you haven't already implemented anything yourself it's hard to judge whether one contribution will work better than the other just because the experimental setups are not the same so they're not targeting the same question.

*21:12*
So there's a real question of how do we make that feel advanced as a community. So we spoke about the theoretical side of improving our understanding, but there's also an empirical side where we would need to build upon evidences that we could compare And so as you mentioned, we we're trying to do this in our team. But do you know of any other maybe initiative what would and what is still to be required?

*21:40*
For example, we kind of focus on the algorithms, but there's also like which benchmark are we targeting, which problems are useful for understanding and what kind of empirical benchmark mark do we want to push our as our SOTA and maybe maybe you want to talk a little bit on this

**Rupert Mitchell**
*22:02*
I guess it's you mentioned like the algorithms are kind of can be kind of complicated and like if you have an implement. I I think one thing that's changed meaningfully in the last year is now Holland is much better at writing code. And so like it's no longer true like it's probably now much easier to go from like a sufficiently accurate description in the appendices like of the out of the equations and like and in the appendices to like a working implementation of someone else's method on your problem without having to have their code directly or like or you can adapt the code like now much easier to adapt their code.

*22:34*
So the like a lot of the just annoying, grinding, like engineering difficulties of like doing comparisons between like methods in like implemented in different framework. it that like were there like three years ago, four years ago. Like probably I expect like way less than now.

*22:50*
Or like like in principle like just like throw more fable at it. Sorry neon or what neon or whatever.

**Alex Davey**
*22:56*
So the other way around, I guess, in the sense that if you do have a paper and you have a code base given by the authors, you can really understand like what are the like what are the exceptions? What are the little cases?

**Rupert Mitchell**
*23:06*
Yeah you can be like what be like so that paper says they do this what do they actually do? Like go find their paper and then it'll come back with like five things that have said they did wrong and three of them will be five. It'll be wrong three times, but like two of them maybe it's yeah. Okay

**Kaitlin Maile**
*23:20*
I can give a personal anecdote. Last week I wanted to implement GradMax on my methods as a comparison. And four years ago I like my hand re-implemented GradMax in my own repos.

*23:34*
that I can compare it against my methods. Because I think there's provided the code to implement it on for MLPs but not for convnets but there was like kind of suggestions on how to implement for convnets and did it all by hand back then and then last week I was looking at for the transformer case looking at at the post the pre and post norm and thinking like this is very complicated and I just asked a Claude agent to implement it and I asked my neon agents to audit it make sure that it was not sabotaged and I trusted it. It didn't work super well.

*24:13*
Turns out GradMax can't learn as fast as a normal dense net and then not nearly as fast as our layers results. But yeah that worked so much faster than it did just a few years ago and hopefully that can help Help our community implement each other's methods to help speed up the prototyping process But on top of how much faster that can all be, I think hopefully we can also continue to define, yeah, like better benchmarks, also better kind of overall setups. I think growing is a very Maybe the best word is ill-defined problem.

*25:05*
Like literally it is an infinite search space. You can think of for example, pruning. Well, like one way to compare a bunch of methods is we all start with one network and then you know then there's a limited number of things you can prune for that network.

*25:19*
Growing there is an infinite number of things you can grow. And if you add any sort of you know box around what you want to grow and then now you've turned it into an artificial growing problem even if you limit it in some sort of way. So if there is a good way to standardize you know benchmarks not just in terms of data sets and problems we're going to try to optimize and get better performance on, but also what are you allowed to do in the growing space?

*25:53*
Are you allowed to grow in every single dimension? Are you allowed to come up with new dimensions to grow? These are all hard questions to answer.

**Pierre Wolinski**
*26:06*
We are talking about benchmarks and community metrics. But what do we aim for? And I I cannot figure out one metric which on which we will all agree.

*26:23*
I remember papers where they claim to have discovered a state-of-the-art neural network on computer vision some computer vision task maybe it it was a at a very high cost but at the end the final performance of the network is a good metric But also why not considering the entire cost of finding a new neural network or the final number of parameters? And also I had some works with people working on chips. It could be interesting also to grow neural networks.

*27:07*
That could fit exactly on a chip. But actually, there is again another limitation, and I don't think we spoke about it, that is the the hardware. We don't only want to build well shaped neural networks with a few with a fewer parameters working very well etc but we want them to work efficiently on gpus or on a specific hardware that is given that we don't choose And I'm thinking about that because one of the earlier ways to see neural intercs were were graphs of neurons.

*27:51*
But actually what works is not that kind of point of view. It's the point of view of the layers when you can perform GPU operations very efficiently. So if you invent a new neural network beating all the baselines, but with which is a mess of a graph with many connections and whatever it's not very practical on the GPU so who would use it So there are many intricate questions and one starting point would be taking one practitioner point of view.

*28:34*
Whatever the big eye companies training transformers with trillions of parameters or computer vision companies of building cameras which must must fit on your network on a chip I don't know But we have to have some goal, a fixed goal, that is given by the practice.

**Rupert Mitchell**
*29:03*
You you also mentioned this thing with the like what can the chip actually do. And there's also another distinction between what can you do in a framework easily, like like you write it in PyTorch and it's fast or you write in JAX and it's fast versus like in principle with like a whole team of CUDA engineers. Like it could be that your network would indeed run fast on the GPU with enough engineering app, but that like you're not gonna be able to write it in PyTorch or JAX Right.

*29:26*
So there's like there's things where the there's the set the set of things which actually run fast in practice if you just write them in torch or JAX is like smaller than the set of things which could run fast, which are smaller than the set of things which like have a good flops count, but like I never gonna run fast. And like it's a little hard to like get this middle region because the engineering effort to push from like the to push from like ah the flops are low to like like the engineering effort to establish that indeed this is a thing which would run fast on the GPU is like quite hard without apart from without having the existence proof of like actually having to but like maybe now with the AIs we can like the kernels too. Yeah, but if you write a sufficiently cutting-edge kernel, you can you can bet that like anthropic is gonna start.

*30:11*
Like Anthropic doesn't want you to be writing like like SOTA training run kernels.

**Guillaume Charpiat**
*30:17*
I think that when you have different kinds of hardware, different kinds of tools, so with new hardware you need like a new specification for like the RAM cost and the computer And I guess in this I mean if the the point is to have something fish we need a model of the hardware

**Stéphane Rivaud**
*30:47*
I would maybe audio I would maybe argue slightly against it by saying that we've shaped our networks given the hardware that we had But if we had a growing network that could have like fantastic properties just a few layers deeper, that might also give a big incentive to do dedicated hardware for specific architectures that could work well in certain areas. But I retain that your initial the your initial point was to first if we want to advance back as a community, we would like to actually structure the questions that we are targeting and maybe make these questions a bit more specific. to growing considerations rather than just trying to mimic other flagship questions that are targeted by the general machine learning community if i understood correctly

**Pierre Wolinski**
*31:38*
that's true and just to answer to your first objection people are working on building ships that are adapted to some architectures

**Stéphane Rivaud**
*31:50*
That is actually the that is actually great.

**Alex Davey**
*31:53*
So maybe related to this one question in the audience is I guess each person will have their own different answer based on the like view of growing but like what's what kind of metric would you consider to be a good test of whether growing is successful like What what is it you're actually trying to to measure to to bench your success against? You know, given that like there are all of these questions like how much training time do you use? What is the what time what is the flops like there are a lot of questions that when we we train it we have a have some notion but what for you is the like fundamental thing that you would like to if you could have a test does it work or not how would you how would you structure this

**Guillaume Charpiat**
*32:40*
separate of conspiracy you want a list of bacteria at the same time So I don't know I guess you don't well you j already said like most must come quite higher that we're not talking about training time. So what counts is a Pareto front, but I think the the idea for us is more to let the user choose actually the best compromise we just propose different like families of models potentially but then what you ask is yeah the very related to the questions before and particular Like if we want to be like more on the benchmark side, if we want to be able to if we know what we want to optimize already, we need an easy way to benchmark things and indeed even if it's easier these days to just reproduce anyone's method using Claude maybe it's better if we have everything we group And even when we ask like to reproduce, I don't know, whatever part from paper, you have to check that it's indeed But if the job is done just once in the library by everything is checked in this button the community if we we look everything like the data sets the the benchmark the and the network

**Rupert Mitchell**
*34:06*
well you then have to pick like a framework to work in right like if everyone works in different frameworks it's it's also quite hard I don't know, so like I don't know, do you guys work in PyTorch or yeah, or is I I've never PyTorch, Pyps.

**Stéphane Rivaud**
*34:21*
There's but I would I would argue that I mean This is you raise an inquest interesting point by saying that in indeed now can simply ask an agent to given a given a well given sufficiently unambiguous description of the problem that we're targeting and maybe the link to the article. It can re-implement many of the experiments itself. But still you would need the article And now we're starting to see that sometimes you get the the article, you don't get the code, and when you try to reproduce it you have already Sometimes you get the code, sometimes you see that there was an error, so it was like good faith, but maybe the conclusions don't hold.

*35:02*
And so I would also argue that Claude has a tendency to work well to to iterate over what it has done. So if you give it like a blank starting point, you might also spending a lot of time rebuilding what has been built in the community. So there might be a certain middle ground where we could have where we know that we want to share some information that allows us to reproduce some results or to agree on the empirical measurement of theoretical ideas and but maybe with respect to this I think we would still need to kind of have a place where we could share compare ideas and maybe reuse code such that we could change settings maybe just that that could be just changing data sets and cost functions But there should be a middle ground that we should be able to find so that we don't have to I don't have to re-implement everything that you did on your side where the prompt would close So and especially because you're raising the question of which framework should we we should use.

*36:07*
I feel that there is If things are to be technical and requires a lot of coding, coding work, we would need to find some kind of middle ground. Do you think of a good abstraction layer and a set of specs that We it would be just mandatory to say if I want to compare my ideas to use.

**Rupert Mitchell**
*36:33*
the like certainly there's a there's a sense in which if the code is like because it's it's easier for Claude to go from like canonical PyTorch code to like and the and the maths to like some implementation that works in like like something which works in some other setting than like just from the maths right so there's there's certainly like but yeah i don't know the i think having the nice it's like it's a coordination problem right it's like it's a quote it's it's somewhat a coordination problem also somewhat just like a people have different like there are things that like like the trade-offs like different people have different like things they want right so it's like kind of hard to like this it's it's you're not gonna get everyone to do the same like this yeah this it's it's like this is academic yeah it's like herding cats Like like like the yeah, I don't know.

**Stéphane Rivaud**
*37:21*
Maybe maybe we would just need to share our code such that we could rerun it.

**Rupert Mitchell**
*37:25*
Yeah.

**Stéphane Rivaud**
*37:25*
But then people would still have to just still have the freedom to

**Rupert Mitchell**
*37:28*
I mean I think people generally do, right? Already it's like on like like like Germany people do share code with

**Alex Davey**
*37:38*
so the slightly different direction but I think there's still one more question I think it'd be nice to get any questions from the audience and it's also an interesting question which is that's like the question is basically should we go back to studying like the basic learning dynamics of neural networks and create tools specifically for that because typically as we see you know all of the like foundational theorem And optimizers are based on this assumption of a fixed architecture. And in growing, often what we do is we alternate between standard training, which makes this assumption, and then some kind of growth. Do you think you know, what do you think about like creating some new kind of optimizer or some alternative optimizer which gets removes this assumption of a fixed architecture See

**Guillaume Charpiat**
*38:34*
on the theoretical side there's also the thing that So one of the reasons why we train people train like large networks in general is that if you put a lot of you don't have like too many optimization issue right when we start having like architectures that are as small as possible we expect issues with local minimum and stuff like that so a question is like How much true is that actually? How much redundancy do we need actually redundancy and how much redundancy do we need in the parameters for the optimization to go well? It's a question that we need to address at some point. Do we need to grow some to have an architecture that is growing but always slightly larger than actually what we need to have a bit of redundancy and have the optimization I would do that's that's one of the aspects. And indeed after that, if you want to merge standard training with growth, indeed like the model promising way I guess is to think in terms of functional space right so and I think there are not that many works like rewriting everything in terms of the the true object which is the function in the end I think the the deep learning community tends to be focused a bit too much on the parametric side like we do the radiant descent respect to parameters and on what is actually the object of interest is it's the output right that's the only thing that actually so I guess there are lots of works in perspective just need to be done

**Rupert Mitchell**
*40:18*
I think certainly there is this there is this feeling when like you have the when you're trying to get like quote good performance on some benchmark, right? And could performance is defined relative to like the like stochastic graduate descent located like combinations of learning rate schedules and initializations and architectures and then you now go and like mess with the architecture like in this really weird way because you're growing the architecture and then like the number of things that are gonna start like jumping out of the shadows and like making your life hard is is very large. So there's this like Because you know they haven't hasn't been this legion of graduate students before you that have like walked over all the landmines first. So

**Guillaume Charpiat**
*40:57*
exactly that's one of the difficulties in benchmarking that when you benchmark against a standard architecture, what we should compare is the total time that was actually used to make it work and and that's something very difficult to estimate right you have like generations of students before who design all these things. I can a fair comparison you should take that into account but it's not an easy task to do but maybe we should stuff

**Rupert Mitchell**
*41:25*
i i really notice this like now when i have like some real problem with some actual EEG and some actual like fMRI and some like actual people whose brains i want to model with with like a neural network. And then I'm like, yes, I would like to press a button which gives me a neural network, which is like sane for this. Like I have like two days, give me a network now.

*41:41*
And then it's like, oh yeah, sorry, would you like a network which does really well on ImageNet? I'm like, no, I don't want one. This is not helpful.

*41:49*
And a lot of people have these like 15 different variations of doing slightly broad image net. like yeah so this is it is situation is very weird when you're like you're suddenly like in like completely novel territory and then like the like it just behaves much much differently and but yet it's so hard to be like then you want to go compare to like standard benchmarks or something and like like the field in which you like kind of train like you like train your methods when you're like working on these is like very different from like you know the metal meets the road and then suddenly like And then like I don't know like I if you're like oh I can get within like a factor of two of the correct archer I'm like but great please just give me like something which is in like a factor of two of the like of like loss of the correct archer architecture this is like so much better than just like like trying the first random thing right but then like no one's gonna get like yeah I think it's it is it is weird like it's like it's like to deal with this. I I have just it has just like struck me very recently when I asked me have these like things where like I don't even know what the right architecture is.

*42:43*
Like you can like just the level of fidelity which would be required to like like like to get if you be like oh I can quickly get to it then get something which is like worse than the best architecture but like by like some even like modif like moderate factor be like very useful but like if you then try to publish that people would think this is garbage because you know it's like like worse on like sorry

**Guillaume Charpiat**
*43:06*
another aspect of this is that architecture is not the sole object here like it's just one element in the full machine learning pipeline and to make it work you need like all the rest like i guess you have heard about this paper ConvNeXt right That basically says that the success due to vision transformers like brought by vision transformers was not due actually to the architecture really bringing transformers into vision, but to the rest of the pipeline Yeah I mean kind of like they transferred all the things and they they were actually better than vision transformers after that the boundary sprinting wasn't it Okay, we can discuss. But still I mean like the architecture is not the only object in the thing and it should not focus just on the architecture, it's the whole thing included make it work in the end

**Stéphane Rivaud**
*43:54*
Then maybe let's now we will proceed to some concluding remarks to close this this round table so maybe let's let's give each of you a time to speak so so as to what you aim to what you aim to push forward in in green networks if you wanted to have people to work on a subject or people to challenge you on on something or just recommendation for the audience and people working in the subjects this is the time for you maybe we will speak like on this on this order starting by starting with pierre maybe

**Pierre Wolinski**
*44:33*
Okay, let me think. I'm not really anymore in the growing neural network but the conclusion is yours and

**Stéphane Rivaud**
*44:45*
defensive.

**Pierre Wolinski**
*44:45*
So So maybe the last thing you said about what's what what's around the architecture is a good start. I'm more focusing on training dynamics in general, which is even in the context of you don't prune, you just keep the same the shut the same architecture is not well understood. So in such a way that it's possible to understand which parts of the neural network, I mean layers, kind of neurons or computing units play what role regarding the data, regarding the location in the neural network. And i think that's that's that could help us to take a good start to understand what is happening when we add layers or add neurons So how we

**Rupert Mitchell**
*45:58*
Okay, I guess like two things. I think like one is I mean just like so what's on my mind now is like I have some like actual like real things where I want to find out your network works right and I guess what so one thing is like that I noticed also when I was doing SENN is that like you having like not only finding growing methods that work but like knowing why they work not in the sense that you have a pretty story and you have a method that works and they agree, but in the sense that like you like have a way of producing pretty stories which are nice theoretically that like work when you take them off the training distribution, right? Such that like I could then go to some like very weird problem that I have. and then go and take the reasoning which we figured out works and then like go transfer like this like I think there's a I feel like at least I don't have like a sufficiently good understanding of what the hell is going on in order to like trust my even if we have cases of growing methods which work and we have like the story for why the method works and the story sounds good I still don't like Like I think we need to find like it's enough on I mean enough understanding of the training process and what's going on that we can like actually have confidence we're even talking about the right things when we try and do that theory on it and then and then I guess you know my my hope is that out of the literature will drop like nice things I can use for modeling those brains that will actually work

**Stéphane Rivaud**
*47:24*
You have to consider that the initial motivation for this workshop was exactly what you said. Kaitlin, any closing words to that?

**Kaitlin Maile**
*47:32*
Yes. Something I would like to see, especially in this growing community, but also maybe this is general science in general is we should be discussing non-positive results more. Your paper doesn't have to have a SOTA claim You don't have to reach something better than the everybody else because A, there's probably some cherry-picked results that got you there. B, there might be bugs that got you there and in other people's work. And also when we when we consider the costs that got you there, especially in the Growing community, when you like look at actually how long it actually took you to develop met that method to try out all the prototypes to tune all of your little hyperparameters you probably spent a lot more than the baseline just because the baselines had hundreds of thousands, if not millions, of you know grad students descending on how to optimize them and finding those perfect architectures in the learning rate etc so if we can open up the floor to just discussing analyses of what's going on, why you think your methods are or are not working. What's difficult about growing a network, what's difficult about your particular problem, then we're not going to keep reinventing the wheel and hopefully we can make more progress on areas that aren't as flashy as

**Guillaume Charpiat**
*49:17*
So actually, yeah, I don't know like because we were using the word community, but I don't know if the growing community is actually special as a community yet. So maybe we need to create a concurrent regular conference for this or maybe keep this workshop something like that but I think we we need to start like actually building a community because like stand up conferences don't really care about frugality or growth or not that much not from the same perspective at least so maybe so maybe it's a good start

**Rupert Mitchell**
*50:01*
How many people are they working on it in the US Like the I mean I know this has been like this seems quite European, right? Like this seems quite French, but like you know the like I I I'm

**Alex Davey**
*50:10*
not from France. So we made a we made a survey on neural networks and we invited all of the people we cited in that survey and about half of them were in the US. So I I think we are actually missing out on quite a large community, but for obvious geographical reasons bit difficult for them to be.

**Rupert Mitchell**
*50:36*
in America or in Germany. I was like yes they think I'm still in Germany so I can come.

**Stéphane Rivaud**
*50:48*
And I think that would be I think that would also be like let's say a better level to convince reviewers when you submit your article that you actually don't have to be SOTA and that actually negative results can improve your understanding on as to why the theory doesn't match your empirical expectations. So yeah I would I would also advocate to have to keep to keep a good synergy now that we meet each other's and see a glimpse of the world that that can be that that can be done. I think that yes we make this recurring what is like strengthening this community or on future on future veins and in other conferences could be good to give us a terrain to explore somewhere we have a crucial lack of understanding of empirical facts Well, that will conclude our roundtable. So I thank again all the speakers in the panel. It's really delightful to listen to your presentation and your comments and we really thank also the all the audience for coming up to this magnificent Turing building of Inria Saclay and for just showing your interest in the problems that we are all trying to tackle and and i hope that you made some great connections learned some informatic results contribution and and I hope that you will try to contribute a little bit more such that we could see drive of growing papers actually growing

**Guillaume Charpiat**
*52:30*
and thank you some the organizers in particular Alex and Julien it wouldn't have Thank you a lot. Thank you so much for

**Stéphane Rivaud**
*52:48*
English.

**Alex Davey**
*52:49*
I think that's completely true.

